1) Interface এবং Type এর পার্থক্য ?
=> TypeScript এ interface এবং type দুটোই object এর shape বা কাঠামো ঠিক করতে ব্যবহৃত হয়। তবে interface সাধারণত শুধু object এর জন্য ব্যবহার হয় এবং এটিকে পরে আবার extend করা যায়। কিন্তু type আরও flexible এতে object ছাড়াও union, tuple, primitive অনেক কিছু define করা যায়। Interface বারবার declare করলে merge হয়, কিন্তু type একবার declare করলে আবার declare করা যায় না। সহজভাবে: interface object design-এ ভালো, type বেশি flexible।

2) keyof এর ব্যবহার ?
=> keyof এমন একটি keyword যা কোনো object-এর সব property নাম বের করে type হিসেবে দেয়। যেমন একটি object এ name, age থাকে তাহলে keyof দিলে "name" | "age" এমন union পাওয়া যায়। এতে ভুল key ব্যবহার করার সুযোগ কমে এবং কোড আরও নিরাপদ হয়। সংক্ষেপে, keyof object-এর keys কে type হিসেবে ব্যবহার করতে সাহায্য করে।