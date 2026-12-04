class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let l=0;
        let r = Math.max(...piles);

        while(l<r){
            const k = Math.floor((l+r)/2);

            let hours =0;
            for(const p of piles){
                hours += Math.ceil(p/k);
            }

            if(hours <= h){
                r = k;
            }
            else{
                l=k+1;
            }
        }
        return l;
    }
}
