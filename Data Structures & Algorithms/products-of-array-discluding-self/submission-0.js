class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    /*
    The division approach (totalProduct / nums[i]) fails when the array contains zeros. Dividing by zero 
    causes runtime errors, and having multiple zeros requires special handling. Always count zeros first: with 
    two or more zeros, the entire result is zeros; with exactly one zero, only the zero's position gets the 
    product of other elements. 
    */

    /* Prefix & Suffix
    Time: O(n) — three passes through the array.
    Space: O(n) — prefix , suffix & result arrays.
    */
    productExceptSelf_(nums) {
        const n = nums.length;
        const prefix = new Array(n);
        const suffix = new Array(n);
        const res = new Array(n);

        let temp =1;
        for(let i =0; i<n; i++){
            prefix[i]=temp;
            temp = nums[i] * temp;
        }
        temp = 1;
         for(let i =n-1; i>=0; i--){
            suffix[i] = temp;
            temp = nums[i] * temp;
        }
        console.log(prefix, suffix)

        for(let i =0; i<n; i++){
            res[i]=(prefix[i] * suffix[i]);
        }
        return res; 
    }
    /*
    Time: O(n) — two passes through the array.
    Auxiliary Space: O(1) — excluding the result array.
    Output Space: O(n) — result array.
    */
    productExceptSelf(nums) {
         const n = nums.length;
         const res = new Array(n);
         let prefix = 1;
         // prefix values 
         for(let i =0; i<n; i++){
            res[i]= prefix;
            prefix = prefix * nums[i];
         }
         console.log(res)
         
         let suffix = 1
          for(let i =n-1; i>=0; i--){
            res[i]= res[i] * suffix;
            suffix = suffix * nums[i];
          }
          return res;
    }
}
