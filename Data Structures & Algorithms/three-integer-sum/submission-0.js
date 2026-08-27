class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let set = new Set();
        nums= nums.sort((a,b)=>a-b)
        for(let i=0; i<nums.length; i++){
            for(let j=i+1; j<nums.length; j++){
                for(let k=j+1; k<nums.length; k++){
                    if(nums[i]+nums[j]+nums[k] == 0){
                        let a = [nums[i],nums[j],nums[k]];
                        set.add(JSON.stringify(a))
                    }
                }
            }
        }
        return Array.from(set).map((i)=> JSON.parse(i))
        
    }
}
