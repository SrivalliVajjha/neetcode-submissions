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
            if (leftMax < rightMax){
                l++;
                leftMax = Math.max(leftMax,heights[l]);
                count += leftMax - heights[l];
            } 
            else {
                r--; 
                rightMax = Math.max(rightMax,heights[r]);
                count += rightMax - heights[r];
            }
        }
        return count; 
    }
    
}
