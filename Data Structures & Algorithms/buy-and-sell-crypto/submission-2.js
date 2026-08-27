class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let profit = 0;
        // for(let i=0; i<prices.length; i++){
        //     for(let j=i+1; j<prices.length; j++){
        //         profit = Math.max(prices[j] - prices[i], profit)
        //     }
        // }
        // return profit;

        let left = 0;
        let right = 1;
        let maxP = 0;

        while(right<prices.length){
            maxP = Math.max(prices[right] - prices[left], maxP);
            if(prices[left] < prices[right]){
                right++;
            }
            else{
                left = right;
                right++;
            }
        }
        return maxP
    }
}
