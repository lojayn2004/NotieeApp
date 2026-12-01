import { Code, Function, Runtime } from "aws-cdk-lib/aws-lambda";
import { Construct } from "constructs";
import * as path from "path";

const NODE_RUNTIME_FUNCTION = Runtime.NODEJS_22_X;


const CODE = Code.fromAsset(
  path.join(__dirname, "..", "..", "..", "backend", "dist", "functions")
);

export class LambdaLayer extends Construct {

    public readonly createNoteFunction: Function;
    public readonly deleteNoteFunction: Function;
    public readonly updateNoteFunction: Function;
    public readonly getNoteByIdFunction: Function;
    public readonly getAllNotesFunction: Function;

    constructor(scope: Construct, id: string) {
        super(scope, id);

        this.createNoteFunction = new Function(this, "CreateNoteFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'CreateNote.handler'

        });



        this.deleteNoteFunction = new Function(this, "DeleteNoteFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'CreateNote.handler'

        });
    
        this.updateNoteFunction = new Function(this, "UpdateNoteFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'UpdateNote.handler'

        });

        this.getNoteByIdFunction = new Function(this, "GetNoteByIdFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'GetNoteById.handler'

        });

        this.getAllNotesFunction = new Function(this, "GetAllNotesFunction", {  
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'GetAllNotes.handler'

        });
    
    
    
    }



    
}