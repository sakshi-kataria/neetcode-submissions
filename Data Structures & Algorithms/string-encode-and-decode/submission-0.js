
class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    /*
        TIME: O(N+K)}
        Since K cannot exceed N for non-empty strings (and empty strings only add metadata), 
        we commonly express this as O(N + K), or O(N) when strings are non-empty.

        SPACE: O(N+K)}
        res: Stores the encoded string.
        strs.join(''): Creates a temporary combined string of N characters.
    */
    encodeBasic(strs) {
        // Handle empty array
        if(strs.length===0){
            return "";
        }
        let res= "";
        // TIME: O(K)
        for(let s of strs){
            res += (s.length) + ","
        }
        // TIME: O(N)
        res = res+ "#" + strs.join('');
        return res;

    }

    /**
     * @param {string} str
     * @returns {string[]}?
     */

    /* 
        Time: O(N + K), where N is the encoded string length and K is the number of strings.
        Space: O(N) for the output and auxiliary arrays. 
    */   
    decodeBasic(str) {
        if(str.length===0){
            return [];
        }
        let count =[], res=[],num="";
        /*
            num	Temporarily collects digits of a length
            For example, num helps us read 12 as one number rather than two separate numbers (1 and 2).
         */
        for(let i=0;i<str.length;i++){
            if(str[i] !== "#"){
                if(str[i]!==","){
                    num += str[i];
                } else{
                    count.push(parseInt(num));
                    num="";
                }
            }else{
                i++;
                for (let c of count) {
                    res.push(str.substr(i, c));
                    i +=c;
                }
                return res; 
            }
        } 
    }
 /* 
        Time: O(N + K), where N is the encoded string length and K is the number of strings.
        Space: O(N) for the output and auxiliary arrays. 
    */
    encode(strs) {
        if(strs.length===0) return "";
        let res= "";
         for(let s of strs){
            res += (s.length) + "#" + s; // o(k) comes from this
        }
        return res;
    }

     /* 
        Time: O(N + K), where N is the encoded string length and K is the number of strings.
        Space: O(N) for the output and auxiliary arrays. 
    */   
    decode(str){
        if(str.length===0) return [];
        let res= [];
        let count = "";
         for(let i=0 ;i< str.length; i++){
            if(str[i]==="#"){
                let size = parseInt(count)
                res.push(str.substr(i+1,size)) // O(K) come from
                i= i+size;
                count="";
            }else{
                count += str[i];
                //For example, count helps us read 12 as one number rather than two separate numbers (1 and 2).
         }
        }
        return res;
    }
}
