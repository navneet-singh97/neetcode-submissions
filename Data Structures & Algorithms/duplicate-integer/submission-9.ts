class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let n:number = nums.length;
        let s = new Set();

        for (let i = 0; i < n; i++) {
            if(s.has(nums[i])){
                return true;
            }
            s.add(nums[i]);
        }
        return false;
    }
}
