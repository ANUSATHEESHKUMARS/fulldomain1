    // mydatabase> f.aggregate([{$group : {_id : '$grade' , people : {$push : '$name'} } } ])
    // [
    //   { _id: 'A', people: [ 'Adharsh' ] },
    //   {
    //     _id: 'B',
    //     people: [
    //       'Dhanush', 'Aidrin',
    //       'Nidhin',  'Vijay',
    //       'Meera',   'Sreeshma',
    //       'Aswin',   'Aysha',
    //       'Sreeya'
    //     ]
    //   }
    // ]
    // mydatabase> f.aggregate([{$group : {_id : 'grade' , people : {$push : '$name'} } }])
    // [
    //   {
    //     _id: 'grade',
    //     people: [
    //       'Adharsh',  'Dhanush',
    //       'Aidrin',   'Nidhin',
    //       'Vijay',    'Meera',
    //       'Sreeshma', 'Aswin',
    //       'Aysha',    'Sreeya'
    //     ]
    //   }
    // ]
    // mydatabase>