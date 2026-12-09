// 1) Central database: paste your Apps Script "Web app" address between the quotes (see backend/SETUP.md).
//    Leave it empty to run without the database (users and logs then stay in each browser).
window.AMEYO_BACKEND = 'https://script.google.com/macros/s/AKfycbwanEDAN2Y8xdKFS_emMA6D8zlwCJTOF9MFbkNfkYMwWYKfyQdUn_6OM8fCFZUITyeC/exec';
// 2) Pages hidden for everyone. Delete a name from the list to show that page again.
//    sum = User List Count, ls = User List Status, hier = User Hierarchy, allusers = All User List,
//    check = Data Check, explorer = API Explorer, db = Database
//    (other names you could hide: camps, procs, um, gmgr, own, report, lookup)
window.AMEYO_HIDE_TABS = ['sum', 'ls', 'hier', 'allusers', 'check', 'explorer', 'db'];
