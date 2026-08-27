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

        let map = new Map();
        for(let i=0; i<nums.length; i++){
            if(!map.has(nums[i])){
                map.set(nums[i])
            }
            else{
                return true;
            }
        }
        return false
    }
}
