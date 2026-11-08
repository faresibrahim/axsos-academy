class MyHashMap(object):

    
    def __init__(self):
        self.hash_table={}    

    def put(self, key, value):
     
        self.hash_table[key] = value

    def get(self, key):
        if key in self.hash_table:
            return self.hash_table[key]
        else:
            return -1
    
    def remove(self, key):
        if key in self.hash_table:
            del self.hash_table[key] 
             
        

   

key=1
value=5
# Your MyHashMap object will be instantiated and called as such:
obj = MyHashMap()
obj.put(key,value)
param_2 = obj.get(key)
obj.remove(key)