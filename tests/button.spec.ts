import {test,Page} from '@playwright/test'
import {go_to} from '../utilities/utils_common.ts'
import {button_interaction} from '../src/ui/buttons.ts'
import {input_data} from '../src/ui/inputs.ts'
import {useful} from '../environment/QA/links.ts'
import {check_box} from '../src/ui/checkbox.ts'
import {radio_input} from '../src/ui/radion.ts'
import { drop_down} from '../src/ui/dropdown.ts'
import {hover_around} from '../src/ui/hover.ts'
import {accessablity_tree} from '../src/ui/accessablity.ts'
import {appear_disappear} from '../src/ui/appearanddisappear.ts'
import {progress_bar} from '../src/ui/progressbar.ts'
import {auto_complete} from '../src/ui/autocomplete.ts'
 
// test('different types of buttons ',async({page})=>{          

//     await go_to(page,useful.BASE_URL);

//     const button_obj = new button_interaction(page);

//     await button_obj.all_buttons() ;

// });


// test('user input data',async({page})=>{

//     await go_to(page,useful.inputs_url);
    
//      const input_data_obj = new input_data(page);
//      await input_data_obj.send_data();

    
// })

// test('user checkbox',async({page})=>{

//     await go_to(page,useful.check_box_url);
    
//      const check_box_obj = new check_box(page);
//      await check_box_obj.check_out();

    
// })

// test('user radion browser select',async({page})=>{

//     await go_to(page,useful.radio_url);
    
//      const radio_obj = new radio_input(page);
//      await radio_obj.select_radio();

    
// })

// test('user drop down',async({page})=>{

//     await go_to(page,useful.drop_down_url);
    
//      const dropdown_obj = new drop_down(page);
//      await dropdown_obj.select_drop_down();

    
// })

// test('user drop down',async({page})=>{

//     await go_to(page,useful.hover_url);
    
//      const hover_obj = new hover_around(page);
//      await hover_obj.hover_on();

    
// });

// test('accessablity',async({page})=>{

//     await go_to(page,useful.accessblity_tree);
    
//      const access_obj = new accessablity_tree(page);
//      await access_obj.access_brief();

    
// })

// test('appear and disappear elements',async({page})=>{

//     await go_to(page,useful.appearanddisappear);
    
//      const appdis_obj = new appear_disappear(page);
//      await appdis_obj.check_function();

    
// })

// test('appear and disappear elements',async({page})=>{

//     await go_to(page,useful.progressbar);
    
//      const appdis_obj = new progress_bar(page);
//      await appdis_obj.progress_check();

    
// })

test('auto complete elements',async({page})=>{

    await go_to(page,useful.auto_complete);
    
     const auto_obj = new auto_complete(page);
     await auto_obj.auto_com();

    
})

