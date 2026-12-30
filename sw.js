self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(j=>j[0]?j[0].focus():clients.openWindow('./#hoje')))});
