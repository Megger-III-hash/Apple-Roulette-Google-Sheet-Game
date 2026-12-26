const sheet = SpreadsheetApp.getActiveSpreadsheet()
const animate = SpreadsheetApp.getActiveSheet()
const props = PropertiesService.getDocumentProperties()

//this puts cell animation to shame
const drawings = animate.getDrawings()
const resetButton = drawings[0]
const spinButton = drawings[2]
const otherButton = drawings[3]
const idlePose = drawings[4]
const gunCheck = drawings[5]
const shootPose = drawings[6]
const eIdlePose = drawings[7]
const eGunCheck = drawings[8]
const eShootPose = drawings[9]
const playerDead = drawings[10]
const enemyDead = drawings[11]
const background = drawings[12]
const background2 = drawings[13]
const background3 = drawings[14]

function start() {
  sheet.getSheetByName('Game').activate()
}

function reset() {
  props.setProperty('cylinders',6)
  props.setProperty('random', Number(Math.floor(Math.random() * 6)))
  
  resetButton.setPosition(3,6,-2000,0)
  idlePose.setPosition(3,6,0,0)
  eIdlePose.setPosition(3,11,0,0)
  spinButton.setPosition(11,3,0,0)
  otherButton.setPosition(19,3,0,0)
  enemyDead.setPosition(3,6,-2000,0)
  playerDead.setPosition(3,6,-2000,0)
}


function shoot() {
  
  idlePose.setPosition(3,6,-1000,0)
  gunCheck.setPosition(3,6,0,0)
  SpreadsheetApp.flush()
  Utilities.sleep(1000)
  

  const dead = checkCylinder('player','player')

  if (dead == 'playerDead') {
    gunCheck.setPosition(3,6,-1000,0)
    deadPlayer()
  } else {
    gunCheck.setPosition(3,6,-1000,0)
    idlePose.setPosition(3,6,0,0)
    SpreadsheetApp.flush()
    enemyTurn()
  }
}

function spin() {
  
  props.setProperty('cylinders',6)
  props.setProperty('random', Math.floor(Math.random() * 6))

  sheet.toast("Spinning cylinder!")
  
  spinButton.setPosition(11,3,-1000,0)
  
}

function shootTheOpponent() {

  idlePose.setPosition(3,6,-1000,0)
  shootPose.setPosition(3,6,0,0)
  SpreadsheetApp.flush()
  Utilities.sleep(1000)
  const dead = checkCylinder('player','enemy')
  if (dead == 'enemyDead') {
    deadEnemy()
  }
  shootPose.setPosition(3,6,-1000,0)
  idlePose.setPosition(3,6,0,0)
  
  otherButton.setPosition(11,3,-1000,0)
  spinButton.setPosition(11,3,-2000,0)

  sheet.getRange('A1').setValue(props.getProperty('cylinders'))
  sheet.getRange('A2').setValue(props.getProperty('random'))
}

// currently does not have all the options that the other player can possibly do and is not easy to manipulate chances
function enemyTurn() {
  //first pick randomly whether to shoot itself, spin or shoot the player
  const pick = Math.floor(Math.random() * 3)

  if (pick == 3) { // 3 means it will shoot itself
    evilGunCheckAnim()
  
  } else if (pick == 2) { // 2 means it will shoot you
    
    spin()
    evilGunCheckAnim()
    
  } else { // 1 means it will shoot you and then itself
    
    eIdlePose.setPosition(3,11,-2000,0)
    eShootPose.setPosition(3,9,-25,0)
    SpreadsheetApp.flush()
    Utilities.sleep(1000)
    

    dead = checkCylinder('enemy','player')
    
    if (dead == 'playerDead') {
      eShootPose.setPosition(3,8,-2000,0)
      eIdlePose.setPosition(3,11,0,0)
      SpreadsheetApp.flush()
      deadPlayer()
    
    } else{
      eShootPose.setPosition(3,8,-2000,0)
      eIdlePose.setPosition(3,11,0,0)
      SpreadsheetApp.flush()
      evilGunCheckAnim()
    }
  }
}
// absolute slop coding T_T
function checkCylinder(whoseTurn,meOrYou) {
  
  const cylinders = Number(props.getProperty('cylinders'))
  const random = Number(props.getProperty('random'))

  if (cylinders == random){
    
    if(whoseTurn == 'player') {
      if(meOrYou == 'player') {
        return 'playerDead'
      } else if(meOrYou == 'enemy') {
        return 'enemyDead'
      }
    } else if(whoseTurn == 'enemy'){
      if(meOrYou == 'player') {
        return 'playerDead'
      } else if(meOrYou == 'enemy'){
        return 'enemyDead'
      }
    }
  } else{
    props.setProperty('cylinders', cylinders - 1)
  }
}

function turnReset() {
  idlePose.setPosition(3,6,0,0)
  eIdlePose.setPosition(3,11,0,0)
  spinButton.setPosition(11,3,0,0)
  otherButton.setPosition(19,3,0,0)
}

function evilGunCheckAnim() {
  
  eIdlePose.setPosition(3,6,-2000,0)
  eGunCheck.setPosition(3,10,-5,0)
  SpreadsheetApp.flush()
  Utilities.sleep(1000)
  

  const dead = checkCylinder('enemy','enemy')
  if (dead == 'enemyDead') {
    eGunCheck.setPosition(3,10,-2000,0)
    deadEnemy()
  } else {
    eGunCheck.setPosition(3,10,-2000,0)
    turnReset()
  }
}

function deadEnemy() {
  eIdlePose.setPosition(3,9,-2000,0)
  enemyDead.setPosition(4,11,0,0)
  SpreadsheetApp.flush()
  Utilities.sleep(1000)

  resetButton.setPosition(13,14,0,0)
}
function deadPlayer() {
  idlePose.setPosition(3,6,-2000,0)
  playerDead.setPosition(3,6,-39,0)
  SpreadsheetApp.flush()
  Utilities.sleep(1000)

  resetButton.setPosition(13,14,0,0)
}
