class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */

   /* sorting Time- o(nlogn) space - o(n)*/
    topKFrequent(nums, k) {
        const count ={};

        // count - Create a hash map to store the frequency of each number.
        for(let i=0;i<nums.length;i++){
            count[nums[i]] = (count[nums[i]] || 0) + 1;
        }
        
        // convert object to array- Build a list of [frequency, number] pairs from the map.
        // Object.entries(count) - [["1",3]...]
        const arr = Object.entries(count).map(([num, freq])=>[freq, parseInt(num)]);

        //Sort this list in ascending order based on frequency.
        arr.sort((a,b)=>b[0]-a[0]);

        
        // Stop when the result contains k elements. slice(0, 2)- Take the first k pairs. 
        // take elements from index 0 up to index 2 (excluding 2).
        // Extract the number from each pair.
        return arr.slice(0,k).map((pair)=>pair[1]);

    }

    /* Bucket Sort */
}
