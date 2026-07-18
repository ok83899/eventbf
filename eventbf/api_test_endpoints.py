import requests

base = 'http://127.0.0.1:8000/api/'
paths = ['tickets/', 'inscriptions/', 'comments/']
for p in paths:
    try:
        r = requests.get(base + p)
        print(p, r.status_code, r.headers.get('content-type'), r.text[:200])
    except Exception as e:
        print(p, 'ERROR', e)
