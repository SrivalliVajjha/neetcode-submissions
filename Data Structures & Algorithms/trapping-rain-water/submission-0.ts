class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(heights: number[]): number {
        if (!heights) return 0;
        let l=0, r= heights.length -1;
        let count = 0;
        let leftMax = heights[l], rightMax = heights[r];

        while(l<r){
            let val =0;
            if (leftMax < rightMax){
                val = Math.min(leftMax,rightMax) - heights[l];
                l++;
                leftMax = Math.max(leftMax,heights[l]);
            } 
            else {
                val =  Math.min(leftMax,rightMax) - heights[r];
                r--; 
                rightMax = Math.max(rightMax,heights[r]);
            }
            if(val >= 0) {
                count += val;
            }
            
        }
        return count; 
    }
    
}
