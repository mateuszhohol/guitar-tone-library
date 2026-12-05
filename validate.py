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
