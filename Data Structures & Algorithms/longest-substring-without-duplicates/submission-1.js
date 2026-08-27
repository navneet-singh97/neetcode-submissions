class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let max = 0;
        for(let i=0; i<s.length; i++){
            let str = ""
            let set = new Set();
            
            for(let j=i; j<s.length; j++){
                if(set.has(s[j])){
                    break;
                }
                str+= s[j];
                set.add(s[j])
                max = Math.max(str.length, max)
            }
        }
        return max;
    }
}
