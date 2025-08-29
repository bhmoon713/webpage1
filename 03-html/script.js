// Connecting to ROS
// -----------------

var ros = new ROSLIB.Ros({
    url: 'wss://i-089b3bc82d42eadec.robotigniteacademy.com/2bc9f40d-ac0c-40e5-b905-ac436edcb6d2/rosbridge/'
});

ros.on('connection', function () {
    console.log('Connected to websocket server.');
});

ros.on('error', function (error) {
    console.log('Error connecting to websocket server: ', error);
});

ros.on('close', function () {
    console.log('Connection to websocket server closed.');
});

var topic = new ROSLIB.Topic({
    ros: ros,
    name: '/fastbot/cmd_vel',
    messageType: 'geometry_msgs/Twist'
})

// Function to send velocity
function setRotationSpeed(speed) {
    // Clamp speed between -1.0 and 1.0
    speed = Math.max(-1.0, Math.min(1.0, speed));

    var msg = new ROSLIB.Message({
        linear: { x: 0.0, y: 0.0, z: 0.0 },
        angular: { x: 0.0, y: 0.0, z: speed }
    });

    topic.publish(msg);
    console.log("Published rotation speed:", speed);
}

// Example usage
setRotationSpeed(-0.7);  // rotate right
