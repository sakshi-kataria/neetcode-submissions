class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    /*
    Tow pointers 
    -Input: nums = [-1, 0, 1, 2, -1, -4]
    -Expected output -
        [
            [-1, -1, 2],
            [-1, 0, 1]
        ]

    Time Complexity: O(n^2)
    - Sorting: O(nlog n)
    - Outer loop: O(n)
    - Inner two-pointer loop: O(n) per iteration.
    - Total: (O(nlog n + n^2) = O(n^2)
    
    Space Complexity: O(1) auxiliary space.
    - Only fixed variables (i, l, r, sum).
    - Excludes sorting's internal memory and output storage.
    
    Interview answer: Time = O(n²), Auxiliary Space = O(1).
     */
    threeSum(nums) {

        /* Sort the array - [-4, -1, -1, 0, 1, 2]
        Because sorting gives us two advantages:
            1. We can use two pointers efficiently.
            2. We can identify duplicate values easily.
        */
        nums.sort((a,b)=>a-b);
        let res=[];

        /*
         - Why n - 2 ? Because we need at least two elements after the fixed element. 
        */
        for(let i=0;i<nums.length-2;i++){

             /* Early termination- Stop when remaining numbers are positive 
                -For example:[1, 2, 3, 4, 5]
                Three positive numbers cannot sum to zero.
                Therefore, stop the outer loop.
             */
            if (nums[i] > 0) break;

             /* Skip duplicate fixed numbers 
            
             */
            if(i>0 && nums[i]===nums[i-1]) continue; 

            let l=i+1, 
            r= nums.length -1 ;
            while(l<r){
                const sum = nums[l] + nums[r] + nums[i];
                if(sum >0){
                    /*
                        Our sum is too large. We need a smaller number. 
                        Since the array is sorted, move r backward.
                    */
                    r--;
                }else if(sum<0){
                    /* Our sum is too small. We need a larger number.*/
                    l++;
                }else{
                    res.push([nums[i],nums[l],nums[r]]);
                    /*
                        Why both?
                        -Because we have already used this combination. We now want to search for another combination. */
                    l++;
                    r--;

                    /*
                    After finding a valid triplet, we move l forward.
                    What if the next value is the same as the previous value?
                    We could generate the same triplet again.
                    So we keep moving l until we find a different value.

                    Two conditions:
                    - l < r: Pointers haven't met.
                    - nums[l] === nums[l - 1]: Current value is a duplicate.
                    Notice that we don't need a separate duplicate check for r in this implementation.
                     */
                    while(l<r && nums[l]=== nums[l-1]){
                        l++;
                    }
                }
            }
        }
        return res;
       
    }
}
