class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */

    /* Tow pointer

    Time Complexity: O(n)
    - Each iteration moves either l or r.
    - Both pointers move only towards each other.
    - Each element is visited at most once.
    - Maximum iterations: O(n).
    
    Space Complexity: O(1)
    - Only two pointers (l, r) and one variable (sum).
    - No additional array, HashMap or data structure
     */
    twoSum(numbers, target) {
        let l =0, 
        r= numbers.length-1;
        while(l<r){
            const sum = numbers[l] + numbers[r];

            if(sum === target){
                /* the problem explicitly asks for 1-indexed indices, 
                whereas JavaScript arrays use 0-based indexing. */
                return [l+1,r+1]
            }

            /*
            Sum is too large: move right pointer left
            This reduces the sum because array is sorted
            */
            if(sum>=target){
               r--;
            }else {
                l++;
            }
            
        }

        return false;
    }
}
