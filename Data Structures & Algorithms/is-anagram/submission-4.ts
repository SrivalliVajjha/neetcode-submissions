class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
      if(s.length != t.length) return false;

      const freq = new Map<string, number>();
      for(const ch of s){
        freq.set(ch, (freq.get(ch) || 0) + 1 );
      }

      for(const ch of t){
        if(!freq.has(ch) || freq.get(ch)! === 0) return false;
        freq.set(ch,freq.get(ch)! -1 );
      }
      return true;
    }
}
