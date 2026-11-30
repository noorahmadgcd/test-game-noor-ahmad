gdjs.Test_32SceneCode = {};
gdjs.Test_32SceneCode.localVariables = [];
gdjs.Test_32SceneCode.idToCallbackMap = new Map();
gdjs.Test_32SceneCode.GDPlayerObjects1= [];
gdjs.Test_32SceneCode.GDPlayerObjects2= [];
gdjs.Test_32SceneCode.GDPlayerObjects3= [];
gdjs.Test_32SceneCode.GDGround_9595TileObjects1= [];
gdjs.Test_32SceneCode.GDGround_9595TileObjects2= [];
gdjs.Test_32SceneCode.GDGround_9595TileObjects3= [];
gdjs.Test_32SceneCode.GDMangoObjects1= [];
gdjs.Test_32SceneCode.GDMangoObjects2= [];
gdjs.Test_32SceneCode.GDMangoObjects3= [];
gdjs.Test_32SceneCode.GDBaddieObjects1= [];
gdjs.Test_32SceneCode.GDBaddieObjects2= [];
gdjs.Test_32SceneCode.GDBaddieObjects3= [];
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1= [];
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects2= [];
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects3= [];
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1= [];
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2= [];
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects3= [];
gdjs.Test_32SceneCode.GDHunger_9595BarObjects1= [];
gdjs.Test_32SceneCode.GDHunger_9595BarObjects2= [];
gdjs.Test_32SceneCode.GDHunger_9595BarObjects3= [];
gdjs.Test_32SceneCode.GDDustPuffObjects1= [];
gdjs.Test_32SceneCode.GDDustPuffObjects2= [];
gdjs.Test_32SceneCode.GDDustPuffObjects3= [];
gdjs.Test_32SceneCode.GDMangoJuiceObjects1= [];
gdjs.Test_32SceneCode.GDMangoJuiceObjects2= [];
gdjs.Test_32SceneCode.GDMangoJuiceObjects3= [];
gdjs.Test_32SceneCode.GDBirdObjects1= [];
gdjs.Test_32SceneCode.GDBirdObjects2= [];
gdjs.Test_32SceneCode.GDBirdObjects3= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects1= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects2= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects3= [];
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1= [];
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects2= [];
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects3= [];
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1= [];
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects2= [];
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects3= [];
gdjs.Test_32SceneCode.GDNewSprite2Objects1= [];
gdjs.Test_32SceneCode.GDNewSprite2Objects2= [];
gdjs.Test_32SceneCode.GDNewSprite2Objects3= [];
gdjs.Test_32SceneCode.GDDoorObjects1= [];
gdjs.Test_32SceneCode.GDDoorObjects2= [];
gdjs.Test_32SceneCode.GDDoorObjects3= [];


gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDMangoObjects1Objects = Hashtable.newFrom({"Mango": gdjs.Test_32SceneCode.GDMangoObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDMangoJuiceObjects1Objects = Hashtable.newFrom({"MangoJuice": gdjs.Test_32SceneCode.GDMangoJuiceObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBaddieObjects2Objects = Hashtable.newFrom({"Baddie": gdjs.Test_32SceneCode.GDBaddieObjects2});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDRight_95959595WaypointObjects2Objects = Hashtable.newFrom({"Right_Waypoint": gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2});
gdjs.Test_32SceneCode.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Test_32SceneCode.GDBaddieObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Right_Waypoint"), gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBaddieObjects2Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDRight_95959595WaypointObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBaddieObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBaddieObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBaddieObjects2[i].returnVariable(gdjs.Test_32SceneCode.GDBaddieObjects2[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBaddieObjects1Objects = Hashtable.newFrom({"Baddie": gdjs.Test_32SceneCode.GDBaddieObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDLeft_95959595WaypointObjects1Objects = Hashtable.newFrom({"Left_Waypoint": gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1});
gdjs.Test_32SceneCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Test_32SceneCode.GDBaddieObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Left_Waypoint"), gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBaddieObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDLeft_95959595WaypointObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBaddieObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBaddieObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBaddieObjects1[i].returnVariable(gdjs.Test_32SceneCode.GDBaddieObjects1[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


};gdjs.Test_32SceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Baddie"), gdjs.Test_32SceneCode.GDBaddieObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDBaddieObjects2.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDBaddieObjects2[i].getVariableString(gdjs.Test_32SceneCode.GDBaddieObjects2[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDBaddieObjects2[k] = gdjs.Test_32SceneCode.GDBaddieObjects2[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDBaddieObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBaddieObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBaddieObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBaddieObjects2[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBaddieObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBaddieObjects2[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Baddie"), gdjs.Test_32SceneCode.GDBaddieObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDBaddieObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDBaddieObjects1[i].getVariableString(gdjs.Test_32SceneCode.GDBaddieObjects1[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDBaddieObjects1[k] = gdjs.Test_32SceneCode.GDBaddieObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDBaddieObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBaddieObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBaddieObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBaddieObjects1[i].getBehavior("Flippable").flipX(true);
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBaddieObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBaddieObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBaddieObjects1Objects = Hashtable.newFrom({"Baddie": gdjs.Test_32SceneCode.GDBaddieObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDDustPuffObjects1Objects = Hashtable.newFrom({"DustPuff": gdjs.Test_32SceneCode.GDDustPuffObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects2});
gdjs.Test_32SceneCode.asyncCallback11663300 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Test_32SceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects2);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects2Objects, 512, 128, "");
}
gdjs.Test_32SceneCode.localVariables.length = 0;
}
gdjs.Test_32SceneCode.idToCallbackMap.set(11663300, gdjs.Test_32SceneCode.asyncCallback11663300);
gdjs.Test_32SceneCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Test_32SceneCode.localVariables);
for (const obj of gdjs.Test_32SceneCode.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Test_32SceneCode.asyncCallback11663300(runtimeScene, asyncObjectsList)), 11663300, asyncObjectsList);
}
}

}


};gdjs.Test_32SceneCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Baddie"), gdjs.Test_32SceneCode.GDBaddieObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBaddieObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDPlayerObjects1[k] = gdjs.Test_32SceneCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDPlayerObjects1 */
gdjs.Test_32SceneCode.GDDustPuffObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDDustPuffObjects1Objects, (( gdjs.Test_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDPlayerObjects1[0].getCenterXInScene()), (( gdjs.Test_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDPlayerObjects1[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDPlayerObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBaddieObjects1Objects = Hashtable.newFrom({"Baddie": gdjs.Test_32SceneCode.GDBaddieObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDDustPuffObjects1Objects = Hashtable.newFrom({"DustPuff": gdjs.Test_32SceneCode.GDDustPuffObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects = Hashtable.newFrom({"Bird": gdjs.Test_32SceneCode.GDBirdObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects = Hashtable.newFrom({"Bird": gdjs.Test_32SceneCode.GDBirdObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBird_95959595Left_95959595MarkerObjects1Objects = Hashtable.newFrom({"Bird_Left_Marker": gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects = Hashtable.newFrom({"Bird": gdjs.Test_32SceneCode.GDBirdObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBird_95959595Right_95959595MarkerObjects1Objects = Hashtable.newFrom({"Bird_Right_Marker": gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects = Hashtable.newFrom({"Bird": gdjs.Test_32SceneCode.GDBirdObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDDoorObjects1Objects = Hashtable.newFrom({"Door": gdjs.Test_32SceneCode.GDDoorObjects1});
gdjs.Test_32SceneCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Mango"), gdjs.Test_32SceneCode.GDMangoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDMangoObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Hunger_Bar"), gdjs.Test_32SceneCode.GDHunger_9595BarObjects1);
/* Reuse gdjs.Test_32SceneCode.GDMangoObjects1 */
gdjs.Test_32SceneCode.GDMangoJuiceObjects1.length = 0;

{for(var i = 0, len = gdjs.Test_32SceneCode.GDMangoObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDMangoObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/yummy_sound.mp3", false, 100, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDHunger_9595BarObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDHunger_9595BarObjects1[i].getBehavior("Text").setText("ate " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() + " mango!");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDMangoJuiceObjects1Objects, (( gdjs.Test_32SceneCode.GDMangoObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDMangoObjects1[0].getCenterXInScene()), (( gdjs.Test_32SceneCode.GDMangoObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDMangoObjects1[0].getCenterYInScene()), "");
}
}

}


{


gdjs.Test_32SceneCode.eventsList2(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Left_Waypoint"), gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1);
gdjs.copyArray(runtimeScene.getObjects("Right_Waypoint"), gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1[k] = gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1[k] = gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1 */
/* Reuse gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1[i].hide();
}
}
}

}


{


gdjs.Test_32SceneCode.eventsList4(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Baddie"), gdjs.Test_32SceneCode.GDBaddieObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBaddieObjects1Objects, false, runtimeScene, false);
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
/* Reuse gdjs.Test_32SceneCode.GDBaddieObjects1 */
gdjs.Test_32SceneCode.GDDustPuffObjects1.length = 0;

{for(var i = 0, len = gdjs.Test_32SceneCode.GDBaddieObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBaddieObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDDustPuffObjects1Objects, (( gdjs.Test_32SceneCode.GDBaddieObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDBaddieObjects1[0].getCenterXInScene()), (( gdjs.Test_32SceneCode.GDBaddieObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDBaddieObjects1[0].getCenterYInScene()), "");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bird"), gdjs.Test_32SceneCode.GDBirdObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, 250, true);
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

gdjs.copyArray(runtimeScene.getObjects("Bird"), gdjs.Test_32SceneCode.GDBirdObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDBirdObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDBirdObjects1[i].getVariableString(gdjs.Test_32SceneCode.GDBirdObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDBirdObjects1[k] = gdjs.Test_32SceneCode.GDBirdObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDBirdObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBirdObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Bird_Right_Marker"), gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects1[i].addForceTowardObject((gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1.length !== 0 ? gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1[0] : null), 300, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bird"), gdjs.Test_32SceneCode.GDBirdObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDBirdObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDBirdObjects1[i].getVariableString(gdjs.Test_32SceneCode.GDBirdObjects1[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDBirdObjects1[k] = gdjs.Test_32SceneCode.GDBirdObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDBirdObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBirdObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Bird_Left_Marker"), gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects1[i].addForceTowardObject((gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1.length !== 0 ? gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1[0] : null), 300, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bird"), gdjs.Test_32SceneCode.GDBirdObjects1);
gdjs.copyArray(runtimeScene.getObjects("Bird_Left_Marker"), gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBird_95959595Left_95959595MarkerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBirdObjects1 */
/* Reuse gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects1[i].returnVariable(gdjs.Test_32SceneCode.GDBirdObjects1[i].getVariables().getFromIndex(0)).setString("right");
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects1[i].getBehavior("Flippable").flipX(true);
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bird"), gdjs.Test_32SceneCode.GDBirdObjects1);
gdjs.copyArray(runtimeScene.getObjects("Bird_Right_Marker"), gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBirdObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDBird_95959595Right_95959595MarkerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDBirdObjects1 */
/* Reuse gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects1[i].returnVariable(gdjs.Test_32SceneCode.GDBirdObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBirdObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBirdObjects1[i].getBehavior("Flippable").flipX(false);
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1[i].hide();
}
}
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
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "End screen", false);
}
}

}


};

gdjs.Test_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Test_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects1.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects2.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects3.length = 0;
gdjs.Test_32SceneCode.GDMangoObjects1.length = 0;
gdjs.Test_32SceneCode.GDMangoObjects2.length = 0;
gdjs.Test_32SceneCode.GDMangoObjects3.length = 0;
gdjs.Test_32SceneCode.GDBaddieObjects1.length = 0;
gdjs.Test_32SceneCode.GDBaddieObjects2.length = 0;
gdjs.Test_32SceneCode.GDBaddieObjects3.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595BarObjects1.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595BarObjects2.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595BarObjects3.length = 0;
gdjs.Test_32SceneCode.GDDustPuffObjects1.length = 0;
gdjs.Test_32SceneCode.GDDustPuffObjects2.length = 0;
gdjs.Test_32SceneCode.GDDustPuffObjects3.length = 0;
gdjs.Test_32SceneCode.GDMangoJuiceObjects1.length = 0;
gdjs.Test_32SceneCode.GDMangoJuiceObjects2.length = 0;
gdjs.Test_32SceneCode.GDMangoJuiceObjects3.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects1.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects2.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects2.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects3.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects2.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Test_32SceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Test_32SceneCode.GDNewSprite2Objects3.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects1.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects2.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects3.length = 0;

gdjs.Test_32SceneCode.eventsList5(runtimeScene);
gdjs.Test_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects1.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects2.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects3.length = 0;
gdjs.Test_32SceneCode.GDMangoObjects1.length = 0;
gdjs.Test_32SceneCode.GDMangoObjects2.length = 0;
gdjs.Test_32SceneCode.GDMangoObjects3.length = 0;
gdjs.Test_32SceneCode.GDBaddieObjects1.length = 0;
gdjs.Test_32SceneCode.GDBaddieObjects2.length = 0;
gdjs.Test_32SceneCode.GDBaddieObjects3.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595BarObjects1.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595BarObjects2.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595BarObjects3.length = 0;
gdjs.Test_32SceneCode.GDDustPuffObjects1.length = 0;
gdjs.Test_32SceneCode.GDDustPuffObjects2.length = 0;
gdjs.Test_32SceneCode.GDDustPuffObjects3.length = 0;
gdjs.Test_32SceneCode.GDMangoJuiceObjects1.length = 0;
gdjs.Test_32SceneCode.GDMangoJuiceObjects2.length = 0;
gdjs.Test_32SceneCode.GDMangoJuiceObjects3.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects1.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects2.length = 0;
gdjs.Test_32SceneCode.GDBirdObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects1.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects2.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Left_9595MarkerObjects3.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects1.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects2.length = 0;
gdjs.Test_32SceneCode.GDBird_9595Right_9595MarkerObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Test_32SceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Test_32SceneCode.GDNewSprite2Objects3.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects1.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects2.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects3.length = 0;


return;

}

gdjs['Test_32SceneCode'] = gdjs.Test_32SceneCode;
