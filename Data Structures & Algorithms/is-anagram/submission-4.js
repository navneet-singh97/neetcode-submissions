class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // return s.split("").sort().join("") === t.split("").sort().join("")
        
        if(s.length!==t.length){
            return false
        }

        let mapS = new Map();
        let mapT = new Map();

        for(let i=0; i<s.length; i++){
            mapS.set(s[i], mapS.get(s[i])+1 || 1)
        }

        for(let i=0; i<t.length; i++){
            mapT.set(t[i], mapT.get(t[i])+1 || 1)
        }

        for(let i=0; i<s.length; i++){
            if(mapS.get(s[i]) !== mapT.get(s[i])){
                return false;
            }
        }

        return true;
    }
}
