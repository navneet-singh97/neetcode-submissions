class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // console.log()
        if(s.split("").sort().join("") === t.split("").sort().join("")){
            return true;
        }
        return false;
    }
}
