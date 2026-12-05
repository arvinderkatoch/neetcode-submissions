class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let max = 0;
        let set = new Set(nums);
        for (let i = 0; i < nums.length; i++) {
            if (!set.has(nums[i] - 1)) {
                let current = nums[i];
                let count = 1;
                while (set.has(current + 1)) {
                    current++;
                    count++;
                }

                max = Math.max(max, count);
            }
        }
        return max;
    }
}
