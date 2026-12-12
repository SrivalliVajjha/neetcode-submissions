class TimeMap {
    private store ;
    constructor() {
        this.store = new Map<string,[number,string][]>() ;
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key: string, value: string, timestamp: number): void {
        if(!this.store.has(key)){
            this.store.set(key,[]);
        }
        this.store.get(key)!.push([timestamp,value]);
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key: string, timestamp: number): string {
        const arr = this.store.get(key);
        if(!arr) return "";

        let l=0, r = arr.length -1 ; 
        let res ="";

        while(l <=r){
            const mid = Math.floor((l+r)/2);

            if(arr[mid][0] <= timestamp){
                res = arr[mid][1];
                l = mid +1;
            }
            else{
                r= mid-1;
            }
        }
        return res;
    }
}
