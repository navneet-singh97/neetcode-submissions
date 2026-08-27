class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        // Brute Force
        // for(let i=0; i<nums.length; i++){
        //     for(let j=i+1; j<nums.length; j++){
        //         if(nums[i]===nums[j]){
        //             return true;
        //         }
        //     }
        // }
        // return false;

        let set = new Set();
        for(let i=0; i<nums.length; i++){
            if(!set.has(nums[i])){
                set.add(nums[i])
            }
            else{
                return true;
            }
        }
        return false
    }
}
