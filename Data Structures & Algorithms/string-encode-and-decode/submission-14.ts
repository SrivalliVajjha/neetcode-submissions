class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let encodeStr:string = "";
        for(let str of strs){
            encodeStr +=  str.length + ")" + str;
        }
        return encodeStr;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const res:string[] = [];
        let i=0;
        while(i<str.length){
            let j=i;
            while(str[j] !== ")") j++;
            const len = Number(str.slice(i,j));
            let word = str.slice(j+1,j+1+len);
            res.push(word);
            i= j+1+len; 
        }
        return res;
    }
}
