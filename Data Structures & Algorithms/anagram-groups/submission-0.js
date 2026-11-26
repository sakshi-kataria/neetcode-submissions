class SortingSolution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    sortingGroupAnagrams(strs) {
        // strs = ["act","pots","tops","cat","stop","hat"]
        let obj={}
        for(let i=0;i<strs.length;i++){
            const sortedStr= strs[i].split('').sort();
            if(!obj[sortedStr]){
                obj[sortedStr]=[]
            }
            obj[sortedStr].push(strs[i])   
        }
        return Object.values(obj);
    }
}

/* Sorting GroupAnagrams **************************
-----------Time---------
Iterate over all strings - o(m)
Split each string strs[i].split('') o(m *n)
Sort each string o(nlogn)
total o(m * (n+nlogn)) means o(mnlogn)

------------Space---------
The object stores the grouped strings.
Across all groups, we store all N strings, each potentially having M characters.
so O(mn)
 */


class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

    groupAnagrams(strs) {
        const group = new Map();
        for(const str of strs){
            const count = new Array(26).fill(0);
            for(let char of str){
                count[char.charCodeAt(0)-97]++;
            }
            const key = count.join('#');
            if(!group.has(key)){
                group.set(key,[]);
            }
            group.get(key).push(str);
        }
        return Array.from(group.values());
    }

}

/*
strs = ["act","pots","tops","cat","stop","hat"]

Step 1: Create a Map
    const group = new Map();

Step 2: Loop through each word
    for(const str in strs){

Step 3: Create a letter counter-Create 26 zeros. Each index represents one letter from a to z.
        const count = new Array(26).fill(0);
           
Step 4: Count each letter
            for(const chr in str){
                count[char.charCodeAt(0)-97]++
            }
             
For eat:
- e → 101 - 97 = index 4 → increment
- a → 97 - 97 = index 0 → increment
- t → 116 - 97 = index 19 → increment
We count how many times each letter appears.

Step 5: Create a key
            const key = count.join('#');

Step 6: Create a group if needed
If this key doesn't exist in the Map, create an empty array for it. 
            if (!groups.has(key)) {
                groups.set(key, []);
            }
            
Step 7: Add the word-
Add the current word to the array associated with its key.
            groups.get(key).push(str);
        }
Step 8: Return the groups 
Extract all group arrays from the Map and return them as a regular array.
        return Array.from(groups.values());

Time complexity: O(N × M)
Space complexity: O(N × M)

Where N = number of words, M = maximum length of a word.
 */



   