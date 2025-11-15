function isAna(str11, str22) {
    const nor = str1 => str1.toLowerCase().split('').sort().join();
    return nor(str11) === nor(str22)
};

console.log(isAna('listen', "Silent"));