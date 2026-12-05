class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums: number[], k: number): number[] {
        const res:number[] = [];
        const dq:number[] = [];

        for(let i=0; i<k; i++){
            while(dq.length > 0 &&  nums[dq[dq.length -1]] <= nums[i]){
                dq.pop();
            }
            dq.push(i);
        }

        for(let i=k;i<nums.length; i++){
            res.push(nums[dq[0]]);

            //remove not part of curr window
            while(dq.length > 0  && dq[0] <= i-k){
                dq.shift()
            }

            //remove smaller vals
             while(dq.length > 0 &&  nums[dq[dq.length -1]] <= nums[i]){
                dq.pop();
            }
            dq.push(i);
        }
        res.push(nums[dq[0]]);
        return res;
    }
}
