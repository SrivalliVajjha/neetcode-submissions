class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
     if(s1.length > s2.length) return false;
     let k = s1.length;

     let need= new Array(26).fill(0);
     let win = new Array(26).fill(0);
     const idx = (c:string) => c.charCodeAt(0) - 97;

     for(let i=0; i<k; i++){
        need[idx(s1[i])]++;
        win[idx(s2[i])]++;
     }
     if(same(need,win)) return true;

     for(let i=k; i< s2.length ; i++){
        win[idx(s2[i])]++;
        win[idx(s2[i-k])]--;
        if(same(need,win)) return true;
     }

    return false;

    }
}
 function same(a:number[],b:number[]):boolean{
       for(let i=0; i< 26; i++) if(a[i] !== b[i]) return false;
       return true; 
    }
