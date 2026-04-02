import re
import zlib

# Read the PDF
with open("pois_project.pdf", "rb") as f:
    pdf = f.read()

# Find all FlateDecode streams
stream_pattern = re.compile(rb'.*?FlateDecode.*?stream(.*?)endstream', re.S)
streams = stream_pattern.findall(pdf)

# Write decompressed content to a text file
with open("pois_project_decompressed.txt", "w", encoding='utf-8', errors='ignore') as out:
    for i, s in enumerate(streams):
        s = s.strip(b'\r\n')
        try:
            decompressed = zlib.decompress(s)
            out.write(f"--- Stream {i+1} ---\n")
            out.write(decompressed.decode('utf-8', errors='ignore'))
            out.write("\n\n")
            print(f"✓ Stream {i+1} decompressed")
        except Exception as e:
            print(f"✗ Stream {i+1} failed: {e}")

print(f"\n✓ Decompressed content saved to pois_project_decompressed.txt")