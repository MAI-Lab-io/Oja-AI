# ClamAV upload scanning

The upload worker streams each completed artifact to `clamd` using ClamAV's `INSTREAM` protocol. It does not load large files into memory. A clean daemon response marks the artifact `clean`; a malware finding marks it `infected` and rejects it. Scanner timeouts, invalid replies, and connection failures mark validation as failed. In production, only clean artifacts can be published.

## Local development on Windows

Run a ClamAV daemon locally, for example with Docker Desktop:

```powershell
docker run --detach --name oja-clamav --restart unless-stopped `
  --publish 127.0.0.1:3310:3310 clamav/clamav:stable
```

The first start downloads virus definitions and may take a few minutes. Keep the TCP port private; ClamAV's TCP protocol has no authentication or encryption. The loopback-only port mapping above limits access to this computer.

In `.env.django`, enable real scans:

```dotenv
UPLOAD_SCAN_MODE=clamav
CLAMAV_HOST=127.0.0.1
CLAMAV_PORT=3310
CLAMAV_TIMEOUT_SECONDS=300
```

Restart both Django and the upload worker (`python manage.py process_uploads`). Confirm the upload page no longer says “malware scanning is not configured.” To return to local development without a daemon, set `UPLOAD_SCAN_MODE=development`; files will be clearly marked `not_scanned` and cannot be published in production.

## Production

Run `clamd` as a separately monitored service on the same private network as Django, or use a local Unix socket if the deployment runtime supports one. Set `CLAMAV_HOST`, `CLAMAV_PORT`, and `CLAMAV_TIMEOUT_SECONDS` in the backend's secret environment. Never expose port 3310 to the public internet.

The platform accepts files up to `UPLOAD_MAX_FILE_BYTES` (1 GiB by default). ClamAV also limits streamed size and scan size through `StreamMaxLength`, `MaxFileSize`, and `MaxScanSize` in `clamd.conf`. Set these limits to cover your configured upload maximum (and expanded content, where applicable); otherwise ClamAV returns an error and the file stays unpublished. Tune daemon memory, timeout, and concurrency for the largest formats you accept. Keep virus definitions updated and monitor daemon health and worker validation failures.

Production settings require `UPLOAD_SCAN_MODE=clamav`. A failed or unavailable daemon never degrades to an unscanned successful upload.

References: [ClamAV INSTREAM protocol](https://docs.clamav.net/manual/Usage/ClamdProtocol.html), [ClamAV Docker deployment](https://docs.clamav.net/manual/Installing/Docker.html), and [ClamAV scanning guidance](https://docs.clamav.net/manual/Usage/Scanning.html).
