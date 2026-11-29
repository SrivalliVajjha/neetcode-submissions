class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
     let n = nums.length;
     let res: number[] = new Array(n).fill(1);
     let pre = 1, pos = 1;
     for(let i=0; i<n; i++){
        res[i] *= pre;
        pre *= nums[i];

        let j = n-(i+1);
        res[j] *= pos;
        pos *= nums[j];
     }
     return res;
    }
    
}
