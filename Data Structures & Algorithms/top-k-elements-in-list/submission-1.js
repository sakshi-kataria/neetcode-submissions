class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */

   /* sorting Time- o(nlogn) space - o(n)*/
    topKFrequentSorting(nums, k) {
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
    topKFrequent(nums, k){
        const count ={}, n= nums.length;
        //nums.length + 1 creates enough buckets to include the maximum possible frequency (nums.length), 
        // because array indexes start at 0).
        // Create a list of groups freq, where freq[i] will store all numbers that appear exactly i times.
        
        const freq = Array.from({ length: n+1}, ()=>[]);

        for(let i=0;i<n;i++){
            count[nums[i]]=(count[nums[i]] || 0 ) + 1;
        }
        
        // For each number and its frequency in the map, add the number to freq[frequency]
        for(const c in count){
            freq[count[c]].push(parseInt(c)); 
        }
        
        // Initialize an empty result list.
        const res=[];

        for(let i= freq.length-1 ;i>0 ;i--){
            for (const n of freq[i]){
                res.push(n);
                if(res.length===k){
                    return res;
                }
            }
        }

    }
}
