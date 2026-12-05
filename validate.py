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
assert all(f'P{i:02}' in ids for i in range(1,100))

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
matches = read('data/matches.json')
assert set(matches) == {e['id'] for e in read('data/soran.json')['entries']}
assert all(m['style'] and m['reason'] for m in matches.values())

boards = read('data/boards.json')
assert set(boards['map']) == {f'P{i:02}' for i in range(1,81)}
for profile in boards['map'].values():
    drive, delay, reverb = boards['profiles'][profile]
    assert drive in [None,'creep',*boards['drive']]
    assert delay in [None,*panels['flashback2']['proposals']]
    assert reverb in [None,'plate',*boards['reverb']]

assert set(boards['guides']) <= set(boards['map'])
assert all(len(v)==5 for v in boards['drive'].values())
assert {g['genre'] for g in boards['guides'].values()} == {'Blues','Metal','Funk','Jazz','Pop Rock','Reggae'}
for g in boards['guides'].values():
    assert all(g[k] for k in ('title','pickup','tone','song','play','fix'))
assert all(len(v)==3 for v in boards['profiles'].values())

import re
clock = re.compile(r'(?:(?:[7-9]|1[0-6]):[0-5][0-9]|17:00)')
amp = read('data/amp.json')
for device in ('soran','flashback2','halloffame2','shredmaster'):
    for entry in read('data/'+device+'.json')['entries']:
        assert clock.fullmatch(amp[entry['id']])
for ident, song in read('data/songs.json').items():
    assert ident not in ids
    assert clock.fullmatch(song['amp'])
    assert len(song['drive']) == 5 and all(clock.fullmatch(x) for x in song['drive'])
    assert song['program'] in boards['map']
    assert song['delay'] in [None,*panels['flashback2']['proposals']]
    assert song['reverb'] in [None,'plate',*boards['reverb']]
    for key in ('part','play','fix'):
        assert len(song[key]) == 2 and all(song[key])
pl = read('data/pl.json')
assert all(g[k] in pl for g in boards['guides'].values() for k in ('title','play','fix'))
