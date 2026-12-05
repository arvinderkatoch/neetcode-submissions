class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        let map = new Map();
        for (let i = 0; i < nums.length; i++) {
            map.set(nums[i], (map.get(nums[i]) || 0) + 1);
        }
        let arr = [...map];

        let len = Math.floor(nums.length / 3);
        let res = [];
        for (let i = 0; i < arr.length; i++) {
            if (arr[i][1] > len) {
                res.push(arr[i][0]);
            }
        }

        return res;
    }
}
