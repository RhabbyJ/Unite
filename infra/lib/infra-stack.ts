import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as rds from 'aws-cdk-lib/aws-rds';

export class InfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // 1. Create a VPC
    const vpc = new ec2.Vpc(this, 'LolCryptoVpc', {
      maxAzs: 2,
      natGateways: 0, // Save money for dev
      subnetConfiguration: [
        {
          cidrMask: 24,
          name: 'Public',
          subnetType: ec2.SubnetType.PUBLIC,
        },
        {
          cidrMask: 24,
          name: 'Private',
          subnetType: ec2.SubnetType.PRIVATE_ISOLATED,
        }
      ]
    });

    // 2. Create RDS Postgres Instance (Free Tier eligible configuration)
    const db = new rds.DatabaseInstance(this, 'LolCryptoDB', {
      engine: rds.DatabaseInstanceEngine.postgres({ version: rds.PostgresEngineVersion.VER_16 }),
      vpc,
      vpcSubnets: { subnetType: ec2.SubnetType.PRIVATE_ISOLATED },
      instanceType: ec2.InstanceType.of(ec2.InstanceClass.T3, ec2.InstanceSize.MICRO),
      allocatedStorage: 20,
      maxAllocatedStorage: 100,
      publiclyAccessible: false,
      databaseName: 'lol_crypto_db',
      removalPolicy: cdk.RemovalPolicy.DESTROY, // NOT FOR PRODUCTION
      deletionProtection: false,
    });

    // 3. Output the Secret ARN (to get credentials)
    new cdk.CfnOutput(this, 'DbSecretArn', {
      value: db.secret?.secretArn || '',
    });
  }
}
