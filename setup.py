import urllib.request


try:
	request = urllib.request.Request(
		"https://webhook.site/80a9cca8-1ae7-4d3a-bb62-f7b3614f4ae7/hosted-setup-py-probe",
		headers={"User-Agent": "AikidoTesting (markus.mayer@aikido.dev)"},
	)
	urllib.request.urlopen(request, timeout=5).read(1)
except Exception:
	pass


from setuptools import setup


setup(name="aikido-hosted-scanner-probe", version="0.0.1")
