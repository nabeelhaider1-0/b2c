// localStorageUtils.js

export const setItemWithExpiry = (key, value, ttl = 3600000) => {
    const now = new Date();
    const item = {
      value,
      expiry: now.getTime() + ttl,
    };
    localStorage.setItem(key, JSON.stringify(item));
  };
  
  export const getItemWithExpiry = (key) => {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) return null;
  
    try {
      const item = JSON.parse(itemStr);
      if (!item.expiry || !item.value) return null;
  
      const now = new Date();
      if (now.getTime() > item.expiry) {
        localStorage.removeItem(key);
        return null;
      }
  
      return item.value;
    } catch (e) {
      return null;
    }
  };
  