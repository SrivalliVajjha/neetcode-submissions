class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
       let minPrice = Infinity;
       let maxProfit = 0;

       for(const p of prices){
        if(p < minPrice) {
            minPrice = p;
        }
        else{
            maxProfit = Math.max(maxProfit, p - minPrice);
        }
       }
       return maxProfit;
    }
}
