const shopping = [
    'mouse',
    'keyboard',
    'monitor',
    'speakers',
    'webcam',
]
test('The testing sheet', () => {
    expect(shopping).toContain('webcam');
})

test('resolve to lemon', async()=>{
     await expect(Promise.resolve('lemon')).resolves.toBe('lemon');
     await expect(Promise.resolve('Lemon')).resolves.not.toBe('Orange');
     await expect(Promise.reject(new Error('lemon'))).rejects.toThrow('lemon');  

})