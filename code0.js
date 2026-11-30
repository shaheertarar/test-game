gdjs.Test_32SceneCode = {};
gdjs.Test_32SceneCode.localVariables = [];
gdjs.Test_32SceneCode.idToCallbackMap = new Map();
gdjs.Test_32SceneCode.GDPlayerObjects1= [];
gdjs.Test_32SceneCode.GDPlayerObjects2= [];
gdjs.Test_32SceneCode.GDPlayerObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects3= [];
gdjs.Test_32SceneCode.GDStrawberryObjects1= [];
gdjs.Test_32SceneCode.GDStrawberryObjects2= [];
gdjs.Test_32SceneCode.GDStrawberryObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects3= [];
gdjs.Test_32SceneCode.GDSlimeObjects1= [];
gdjs.Test_32SceneCode.GDSlimeObjects2= [];
gdjs.Test_32SceneCode.GDSlimeObjects3= [];
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1= [];
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects2= [];
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects3= [];
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1= [];
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2= [];
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects3= [];
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1= [];
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects2= [];
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects3= [];
gdjs.Test_32SceneCode.GDConfettiObjects1= [];
gdjs.Test_32SceneCode.GDConfettiObjects2= [];
gdjs.Test_32SceneCode.GDConfettiObjects3= [];
gdjs.Test_32SceneCode.GDStrawberry_9595JuiceObjects1= [];
gdjs.Test_32SceneCode.GDStrawberry_9595JuiceObjects2= [];
gdjs.Test_32SceneCode.GDStrawberry_9595JuiceObjects3= [];
gdjs.Test_32SceneCode.GDGasObjects1= [];
gdjs.Test_32SceneCode.GDGasObjects2= [];
gdjs.Test_32SceneCode.GDGasObjects3= [];
gdjs.Test_32SceneCode.GDBirdObjects1= [];
gdjs.Test_32SceneCode.GDBirdObjects2= [];
gdjs.Test_32SceneCode.GDBirdObjects3= [];
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1= [];
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects2= [];
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects3= [];
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1= [];
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects2= [];
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects3= [];
gdjs.Test_32SceneCode.GDBackgroundObjects1= [];
gdjs.Test_32SceneCode.GDBackgroundObjects2= [];
gdjs.Test_32SceneCode.GDBackgroundObjects3= [];
gdjs.Test_32SceneCode.GDDoorObjects1= [];
gdjs.Test_32SceneCode.GDDoorObjects2= [];
gdjs.Test_32SceneCode.GDDoorObjects3= [];


gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDStrawberryObjects1Objects = Hashtable.newFrom({"Strawberry": gdjs.Test_32SceneCode.GDStrawberryObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDStrawberry_95959595JuiceObjects1Objects = Hashtable.newFrom({"Strawberry_Juice": gdjs.Test_32SceneCode.GDStrawberry_9595JuiceObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlimeObjects2Objects = Hashtable.newFrom({"Slime": gdjs.Test_32SceneCode.GDSlimeObjects2});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDLeft_95959595WaypointObjects2Objects = Hashtable.newFrom({"Left_Waypoint": gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects2});
gdjs.Test_32SceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Left_Waypoint"), gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects2);
/* Reuse gdjs.Test_32SceneCode.GDSlimeObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlimeObjects2Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDLeft_95959595WaypointObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDSlimeObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlimeObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlimeObjects2[i].returnVariable(gdjs.Test_32SceneCode.GDSlimeObjects2[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlimeObjects1Objects = Hashtable.newFrom({"Slime": gdjs.Test_32SceneCode.GDSlimeObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDRight_95959595WaypointObjects1Objects = Hashtable.newFrom({"Right_Waypoint": gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1});
gdjs.Test_32SceneCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Right_Waypoint"), gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1);
/* Reuse gdjs.Test_32SceneCode.GDSlimeObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlimeObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDRight_95959595WaypointObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDSlimeObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlimeObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlimeObjects1[i].returnVariable(gdjs.Test_32SceneCode.GDSlimeObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


};gdjs.Test_32SceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Slime"), gdjs.Test_32SceneCode.GDSlimeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDSlimeObjects2.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDSlimeObjects2[i].getVariableString(gdjs.Test_32SceneCode.GDSlimeObjects2[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDSlimeObjects2[k] = gdjs.Test_32SceneCode.GDSlimeObjects2[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDSlimeObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDSlimeObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlimeObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlimeObjects2[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlimeObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlimeObjects2[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slime"), gdjs.Test_32SceneCode.GDSlimeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDSlimeObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDSlimeObjects1[i].getVariableString(gdjs.Test_32SceneCode.GDSlimeObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDSlimeObjects1[k] = gdjs.Test_32SceneCode.GDSlimeObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDSlimeObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDSlimeObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlimeObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlimeObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlimeObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlimeObjects1[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects2});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlimeObjects2Objects = Hashtable.newFrom({"Slime": gdjs.Test_32SceneCode.GDSlimeObjects2});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDConfettiObjects2Objects = Hashtable.newFrom({"Confetti": gdjs.Test_32SceneCode.GDConfettiObjects2});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects3Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects3});
gdjs.Test_32SceneCode.asyncCallback11255532 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Test_32SceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects3);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects3Objects, 300, 0, "");
}
gdjs.Test_32SceneCode.localVariables.length = 0;
}
gdjs.Test_32SceneCode.idToCallbackMap.set(11255532, gdjs.Test_32SceneCode.asyncCallback11255532);
gdjs.Test_32SceneCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Test_32SceneCode.localVariables);
for (const obj of gdjs.Test_32SceneCode.GDPlayerObjects2) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Test_32SceneCode.asyncCallback11255532(runtimeScene, asyncObjectsList)), 11255532, asyncObjectsList);
}
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlimeObjects1Objects = Hashtable.newFrom({"Slime": gdjs.Test_32SceneCode.GDSlimeObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDGasObjects1Objects = Hashtable.newFrom({"Gas": gdjs.Test_32SceneCode.GDGasObjects1});
gdjs.Test_32SceneCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Slime"), gdjs.Test_32SceneCode.GDSlimeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects2Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlimeObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDPlayerObjects2[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDPlayerObjects2[k] = gdjs.Test_32SceneCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDPlayerObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDPlayerObjects2 */
gdjs.Test_32SceneCode.GDConfettiObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDConfettiObjects2Objects, (( gdjs.Test_32SceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDPlayerObjects2[0].getCenterXInScene()), (( gdjs.Test_32SceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDPlayerObjects2[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDPlayerObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slime"), gdjs.Test_32SceneCode.GDSlimeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlimeObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDPlayerObjects1[k] = gdjs.Test_32SceneCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDSlimeObjects1 */
gdjs.Test_32SceneCode.GDGasObjects1.length = 0;

{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlimeObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlimeObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDGasObjects1Objects, (( gdjs.Test_32SceneCode.GDSlimeObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDSlimeObjects1[0].getCenterXInScene()), (( gdjs.Test_32SceneCode.GDSlimeObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDSlimeObjects1[0].getCenterYInScene()), "");
}
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects = Hashtable.newFrom({"Bird": gdjs.Test_32SceneCode.GDBirdObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects2Objects = Hashtable.newFrom({"Bird": gdjs.Test_32SceneCode.GDBirdObjects2});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBird_95959595Left_95959595MarkerObjects2Objects = Hashtable.newFrom({"Bird_Left_Marker": gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects2});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects = Hashtable.newFrom({"Bird": gdjs.Test_32SceneCode.GDBirdObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBird_95959595Right_95959595MarkerObjects1Objects = Hashtable.newFrom({"Bird_Right_Marker": gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1});
gdjs.Test_32SceneCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Test_32SceneCode.GDBirdObjects1, gdjs.Test_32SceneCode.GDBirdObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDBirdObjects2.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDBirdObjects2[i].getVariableString(gdjs.Test_32SceneCode.GDBirdObjects2[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDBirdObjects2[k] = gdjs.Test_32SceneCode.GDBirdObjects2[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDBirdObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBirdObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Bird_Right_Marker"), gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects2);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects2[i].addForceTowardObject((gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects2.length !== 0 ? gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects2[0] : null), 300, 0);
}
}
}

}


{

gdjs.copyArray(gdjs.Test_32SceneCode.GDBirdObjects1, gdjs.Test_32SceneCode.GDBirdObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDBirdObjects2.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDBirdObjects2[i].getVariableString(gdjs.Test_32SceneCode.GDBirdObjects2[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDBirdObjects2[k] = gdjs.Test_32SceneCode.GDBirdObjects2[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDBirdObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBirdObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Bird_Left_Marker"), gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects2);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects2[i].addForceTowardObject((gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects2.length !== 0 ? gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects2[0] : null), 300, 0);
}
}
}

}


{

gdjs.copyArray(gdjs.Test_32SceneCode.GDBirdObjects1, gdjs.Test_32SceneCode.GDBirdObjects2);

gdjs.copyArray(runtimeScene.getObjects("Bird_Left_Marker"), gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects2Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBird_95959595Left_95959595MarkerObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBirdObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects2[i].returnVariable(gdjs.Test_32SceneCode.GDBirdObjects2[i].getVariables().getFromIndex(0)).setString("right");
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects2[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{

/* Reuse gdjs.Test_32SceneCode.GDBirdObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Bird_Right_Marker"), gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBird_95959595Right_95959595MarkerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBirdObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects1[i].returnVariable(gdjs.Test_32SceneCode.GDBirdObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects = Hashtable.newFrom({"Bird": gdjs.Test_32SceneCode.GDBirdObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDDoorObjects1Objects = Hashtable.newFrom({"Door": gdjs.Test_32SceneCode.GDDoorObjects1});
gdjs.Test_32SceneCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Bird_Left_Marker"), gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Bird_Right_Marker"), gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Left_Waypoint"), gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1);
gdjs.copyArray(runtimeScene.getObjects("Right_Waypoint"), gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Strawberry"), gdjs.Test_32SceneCode.GDStrawberryObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDStrawberryObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Hunger_Meter"), gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1);
/* Reuse gdjs.Test_32SceneCode.GDStrawberryObjects1 */
gdjs.Test_32SceneCode.GDStrawberry_9595JuiceObjects1.length = 0;

{for(var i = 0, len = gdjs.Test_32SceneCode.GDStrawberryObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDStrawberryObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/pickups/apple_bite.ogg", false, 100, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1[i].getBehavior("Text").setText("I have eaten " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDStrawberry_95959595JuiceObjects1Objects, (( gdjs.Test_32SceneCode.GDStrawberryObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDStrawberryObjects1[0].getCenterXInScene()), (( gdjs.Test_32SceneCode.GDStrawberryObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDStrawberryObjects1[0].getCenterYInScene()), "");
}
}

}


{


gdjs.Test_32SceneCode.eventsList2(runtimeScene);
}


{


gdjs.Test_32SceneCode.eventsList4(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Bird"), gdjs.Test_32SceneCode.GDBirdObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, 250, true);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Test_32SceneCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bird"), gdjs.Test_32SceneCode.GDBirdObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, 250, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBirdObjects1 */
/* Reuse gdjs.Test_32SceneCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects1[i].addForceTowardObject((gdjs.Test_32SceneCode.GDPlayerObjects1.length !== 0 ? gdjs.Test_32SceneCode.GDPlayerObjects1[0] : null), 200, 0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Door"), gdjs.Test_32SceneCode.GDDoorObjects1);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDDoorObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDDoorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Door"), gdjs.Test_32SceneCode.GDDoorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDDoorObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDDoorObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDDoorObjects1[i].getBehavior("Animation").getAnimationName() == "Open" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDDoorObjects1[k] = gdjs.Test_32SceneCode.GDDoorObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDDoorObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "End Screen", false);
}
}

}


};

gdjs.Test_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Test_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects3.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects1.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects2.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects3.length = 0;
gdjs.Test_32SceneCode.GDSlimeObjects1.length = 0;
gdjs.Test_32SceneCode.GDSlimeObjects2.length = 0;
gdjs.Test_32SceneCode.GDSlimeObjects3.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects2.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects3.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects1.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects2.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects3.length = 0;
gdjs.Test_32SceneCode.GDStrawberry_9595JuiceObjects1.length = 0;
gdjs.Test_32SceneCode.GDStrawberry_9595JuiceObjects2.length = 0;
gdjs.Test_32SceneCode.GDStrawberry_9595JuiceObjects3.length = 0;
gdjs.Test_32SceneCode.GDGasObjects1.length = 0;
gdjs.Test_32SceneCode.GDGasObjects2.length = 0;
gdjs.Test_32SceneCode.GDGasObjects3.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects1.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects2.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects3.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects2.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects3.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects2.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects3.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects3.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects1.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects2.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects3.length = 0;

gdjs.Test_32SceneCode.eventsList6(runtimeScene);
gdjs.Test_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects3.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects1.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects2.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects3.length = 0;
gdjs.Test_32SceneCode.GDSlimeObjects1.length = 0;
gdjs.Test_32SceneCode.GDSlimeObjects2.length = 0;
gdjs.Test_32SceneCode.GDSlimeObjects3.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects2.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects3.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects1.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects2.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects3.length = 0;
gdjs.Test_32SceneCode.GDStrawberry_9595JuiceObjects1.length = 0;
gdjs.Test_32SceneCode.GDStrawberry_9595JuiceObjects2.length = 0;
gdjs.Test_32SceneCode.GDStrawberry_9595JuiceObjects3.length = 0;
gdjs.Test_32SceneCode.GDGasObjects1.length = 0;
gdjs.Test_32SceneCode.GDGasObjects2.length = 0;
gdjs.Test_32SceneCode.GDGasObjects3.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects1.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects2.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects3.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects2.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects3.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects2.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects3.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects3.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects1.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects2.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects3.length = 0;


return;

}

gdjs['Test_32SceneCode'] = gdjs.Test_32SceneCode;
