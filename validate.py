import json, pathlib, jsonschema
root = pathlib.Path(__file__).parent
def read(path):
    return json.loads((root / path).read_text())
schema = read('schema.json')
ids = set()
for device in schema['properties']['device']['enum']:
    doc = read('data/' + device + '.json')
    jsonschema.validate(doc, schema)
    assert doc['device'] == device
    for entry in doc['entries']:
        assert entry['id'] not in ids
        ids.add(entry['id'])
        if device == 'shredmaster':
            assert set(entry['settings']) == set(doc['controls'])
    print(device, len(doc['entries']))

panels = read('data/panels.json')
for device, panel in panels.items():
    doc = read('data/' + device + '.json')
    active = {e['id']: e['settings'] for e in doc['entries'] if e['settings'].get('Enabled', True)}
    assert active.keys() == panel['proposals'].keys()
    switch, allowed = ('Subdivision', ['quarter','dotted','both']) if device == 'flashback2' else ('PreDelay', ['short','long'])
    for ident, original in active.items():
        values = {**original, **panel['proposals'][ident]}
        assert values['Type'] in panel['types'] and values[switch] in allowed
        assert all(values.get(k) for k in doc['controls'])
        jsonschema.validate({**doc, 'entries':[{**next(e for e in doc['entries'] if e['id']==ident), 'settings':values}]}, schema)

import re
boards = read('data/boards.json')
catalog = read('data/board-search.json')
assert boards['status'] == 'proposal'
assert boards['settings'].keys() == catalog.keys()
clock = re.compile(r'(?:[7-9]|1[0-6]):[0-5][0-9]|17:00')
for key, count in [('tube',3), ('shred',5)]:
    for values in boards[key].values():
        assert len(values) == count and all(clock.fullmatch(v) for v in values)
for device, panel in panels.items():
    doc = read('data/' + device + '.json')
    switch, allowed = ('Subdivision', ['quarter','dotted','both']) if device == 'flashback2' else ('PreDelay', ['short','long'])
    for ident, values in panel['recommendations'].items():
        assert set(values) == {*doc['controls'], 'Type', switch}
        assert all(clock.fullmatch(values[k]) for k in doc['controls'])
        assert values['Type'] in panel['types'] and values[switch] in allowed
        entry = dict(id=ident, name=ident, status='proposal', source='PROJECT.md', settings=values, note='')
        jsonschema.validate({**doc, 'entries':[entry]}, schema)

seen = set()
for ident, item in catalog.items():
    assert re.fullmatch('[a-zA-Z0-9-]+', ident) and ident not in ids
    ids.add(ident)
    assert item['group'] in ('style','band')
    for lang in ('pl','en'):
        name = item[lang].strip().casefold()
        key = (item['group'], lang, name)
        assert name and key not in seen
        seen.add(key)
    variants = boards['settings'][ident]
    assert set(variants) == {'clean','drive'}
    # A change of variant should require footswitches only.
    clean, drive = variants['clean'], variants['drive']
    for device in clean.keys() & drive.keys():
        assert clean[device] == drive[device], (ident, device, 'requires redialing')
    for mode, settings in variants.items():
        assert clock.fullmatch(settings['amp'])
        assert bool({'tube','shred'} & settings.keys()) == (mode == 'drive')
        assert settings.keys() <= {'tube','shred','delay','reverb','amp'}
        for key in ('tube','shred'):
            if key in settings:
                assert settings[key] in boards[key]
        for key, device in [('delay','flashback2'), ('reverb','halloffame2')]:
            if key in settings:
                assert settings[key] in panels[device]['recommendations']
for group in ('style','band'):
    print(group, sum(v['group'] == group for v in catalog.values()))
for item in catalog.values():
    for alias in item.get('aliases', []):
        assert alias not in ids
        ids.add(alias)
