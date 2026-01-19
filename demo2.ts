import { SortedList } from "./SortedList.ts";

const list: SortedList = new SortedList();
list.add(10);
list.add(20);
list.add(30);
list.add(40);
list.add(17);
list.add(50);
list.add(5);
list.add(25);
list.add(38);

console.log(list.toString());