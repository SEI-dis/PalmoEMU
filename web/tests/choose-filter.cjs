// SPDX-License-Identifier: AGPL-3.0-or-later
exports.chooseFilter=async function chooseFilter(page,mode){
 const trigger=page.locator('[data-setting=filter]');
 if(await trigger.getAttribute('value')===mode)return;
 await trigger.click();
 const picker=page.locator('dialog.filter-picker');
 await picker.locator('input[name=video-filter][value="'+mode+'"]').click();
 await picker.waitFor({state:'hidden'});
};
