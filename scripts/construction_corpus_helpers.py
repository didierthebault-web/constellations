import re,unicodedata
def norm(s):
    s=s.replace('\u00ad','').replace('’',"'").replace('–','-').replace('—','-')
    return re.sub(r'\s+',' ',''.join(c for c in unicodedata.normalize('NFD',s) if unicodedata.category(c)!='Mn')).lower().strip()
