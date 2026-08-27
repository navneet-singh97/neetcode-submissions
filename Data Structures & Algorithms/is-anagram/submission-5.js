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

        for(let i=0; i<s.length; i++){
            mapS.set(s[i], mapS.get(s[i])+1 || 1)
        }

        for(let i=0; i<t.length; i++){
            if(!mapS.has(t[i])) return false;
            mapS.set(t[i], mapS.get(t[i]) - 1);
            if(mapS.get(t[i]) < 0) return false;
        }

        return true;
    }
}
