class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    
    /*
        Reverse String
        Overall Time Complexity: O(n) terate through s

        Space Complexity: O(n)
        You allocate additional memory for:
        1. newStr → O(n)
        2. split('') → O(n)
        3. reverse() → O(n)
        4. join('') → O(n)
    */
    isAlphabhet(c){
        return((c>='a' && c<='z') || (c>='A' && c<='Z' ) || (c>='0' && c<='9' ))
    }
    isPalindromeReverse(s) {
        let newStr ="";
        for(let c of s){
            if(this.isAlphabhet(c)){
                newStr+= c.toLowerCase();
            }
        }
        return newStr === newStr.split('').reverse().join('');
    }

    /*
    Two pointer 
    
    Time Complexity: O(n) 
    - Both pointers move only towards each other.
    - Each character is visited at most once.
    -Nested while loops do not make it O(n²), because pointers never move backwards.


    Space Complexity: O(1)
    - Only two pointer variables: l and r.
     */
    isPalindrome(s){
        let l= 0, r = s.length -1;
         while(l<r){

            // A while skips all consecutive non-alphanumeric characters. s = ".,,A,,,a,,."
            // Skip non-alphanumeric characters from left
            while(!this.isAlphabhet(s[l]) && l<r){
                l++;
            }

            // Skip non-alphanumeric characters from right
            while(!this.isAlphabhet(s[r]) && l<r){
                r--;
            }

            // Compare characters (case insensitive)
            if(s[r].toLowerCase() !==s[l].toLowerCase() ){
                return false;
            }
            l++;
            r--;
         }
         return true;
    }
    
}
