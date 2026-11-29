import Notification from '../models/Notification.js';
export const notify=(user,title,text,link='')=>Notification.create({user,title,text,link}).catch(()=>{});
