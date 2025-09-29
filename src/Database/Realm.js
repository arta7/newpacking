import Realm from 'realm';


const realm = new Realm({
    path: 'Packing.realm',
    schema: [
     
      {
        name: 'SaveFile',
        properties: {
          Id: { type: 'int', default: 0 },
          UserName: 'string',
          FilePath:'string',
          FileType:'string',
          FileName: 'string',
          Status: 'int'
        },
      },

    ],
  })


  export default realm;
