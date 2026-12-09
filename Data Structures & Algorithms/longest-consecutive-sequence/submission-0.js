class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    /* Hash Set
        Time Complexity: O(n) average
        Why?
        1. Creating the Set takes O(n).
        2. The outer loop iterates at most n times.
        3. The inner while loop only runs for the start of each consecutive 
        sequence (num - 1 doesn't exist).
        4. Each number is traversed only once across all inner loops.
        Key point: Although there are nested loops, the inner loop doesn't 
        restart for every number.
    
     */
    longestConsecutiveHasSet(nums) {
        const numSet = new Set(nums);
        let res=0;
        for(let num of nums){
            if(!numSet.has(num-1)){
                let len = 1;
                while(numSet.has(num+len)){
                    len++;
                }
                res = Math.max(res,len);
            }
        }
        return res;
    }
    longestConsecutive(nums){
    // The Map stores the length of a consecutive sequence at its boundaries.
        const mp = new Map();
        let res = 0;  // Tracks the longest sequence found so far.
        for (const num of nums) {
            // Skip duplicates. We have already processed this number.
            if (mp.has(num)) continue;
           
           /* 
            Get the length of the consecutive sequence adjacent to 
            num on the left.
            num - 1 is the last number of that sequence.
            
            [1, 2, 3]  4  [5, 6]
                       ↑
                      num
            - mp.get(3) → left sequence length = 3.
            - mp.get(5) → right sequence length = 2.
           */
            const left = mp.get(num - 1) || 0;

            /* 
                Get the length of the consecutive sequence 
                adjacent to num on the right.
                num + 1 is the first number of that sequence. 
            */
            const right = mp.get(num + 1) || 0;

            // Merge both sequences with the current number.
             // New length = left sequence + current number + right sequence.
            const length = left + 1 + right;

            // Store the new sequence length at the current number.
            mp.set(num, length);  

            // Update the left boundary with the new sequence length.
            mp.set(num - left, length);
           
            // Update the right boundary with the new sequence length.
            mp.set(num + right, length);
            
             // Update the maximum sequence length.
            res = Math.max(res, length);
        }
        return res;
    }
}

/*
 Hash Map
 */
