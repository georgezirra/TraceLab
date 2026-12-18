import hashlib,struct,zipfile,json,pathlib
d=pathlib.Path('.')
b=bytearray(1474560)
struct.pack_into('<3s8sHBHBHHBHHHII3BI11s8s',b,0,b'\xeb\x3c\x90',b'MSDOS5.0',512,1,1,2,224,2880,240,9,18,2,0,0,0,0,41,455,'TRACE01    '.encode(),b'FAT12   ')
b[510:512]=b'\x55\xaa'
fat=bytearray(4608)
fat[:6]=bytes.fromhex('f0ffffffffff')
b[512:5120]=b[5120:9728]=fat
files=[('INTAKE  TXT',9,0,'Cedar Studio | Training inventory 17\r\nDelivery expected: 12 blue folders.\r\n'),('COUNT   CSV',9,26,'item,expected,received\r\nblue folders,12,10\r\n'),('MEMO    TXT',9,42,'Cedar Studio | Shelf B\r\nTwo blue folders set aside for display. Recheck before closing the count.\r\n')]
for i,(name,h,m,body) in enumerate(files):
 t=h*2048+m*32
 date=45*512+6*32+12
 struct.pack_into('<11sBBB7HI',b,9728+32*i,name.encode(),32,0,0,t,date,date,0,t,date,i+2,len(body))
 if i==2:b[9792]=229
 p=(33+i)*512
 b[p:p+len(body)]=body.encode()
digest=lambda a:hashlib.sha256(a).hexdigest()
(d/'DF01.dd').write_bytes(b)
c=b.copy()
c[c.index(b',10\r')+2]=49
(d/'comparison.dd').write_bytes(c)
manifest='DF-01 | Cedar Studio | Fictional training only\nAuthorised by fictional custodian R. Vale. Examine only these files to reconcile inventory 17.\nFAT12 clock set to UTC by scenario. Handover 2025-06-12 10:00 UTC.\nSHA-256  '+digest(b)+'  DF01.dd (1474560 bytes)\ncomparison.dd is intentionally altered. Use only in the browser comparison.\nWork on a duplicate. Do not mount or write to a device.\n'
(d/'manifest.txt').write_text(manifest)
with zipfile.ZipFile(d/'DF01.zip','w',8) as z:
 for n in ['DF01.dd','comparison.dd','manifest.txt']:z.write(d/n,n)
(d/'digest.js').write_text('const reference="'+digest(b)+'", changed="'+digest(c)+'";')
print(manifest)
