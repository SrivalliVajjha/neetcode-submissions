/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head: ListNode | null): boolean {
        if(head === null || head.next === null) return false;

        let s = head;
        let f = head.next;

        while(f != null && f!.next != null){
            s = s.next;
            f = f.next!.next;

            if(f === s) return true;
        }
        return false;


    }
}
