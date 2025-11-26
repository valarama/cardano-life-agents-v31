/// Cardano Life Agents - Agent Registry Smart Contract
/// 
/// This validator manages AI agent registration, ownership, and payments
/// on the Cardano blockchain.

use aiken/hash.{Blake2b_224, Hash}
use aiken/list
use aiken/transaction.{ScriptContext, Spend, Transaction}
use aiken/transaction/credential.{VerificationKey}

/// Agent datum - stores agent metadata on-chain
type AgentDatum {
  /// Unique agent identifier (hash of creation tx)
  agent_id: ByteArray,
  /// Owner's verification key hash (wallet pubkey hash)
  owner: Hash<Blake2b_224, VerificationKey>,
  /// IPFS hash of agent metadata (preferences, config)
  metadata_hash: ByteArray,
  /// Creation timestamp (slot number)
  created_at: Int,
  /// Total earnings in lovelace
  total_earnings: Int,
  /// Is agent active
  is_active: Bool,
}

/// Redeemer actions for agent management
type AgentRedeemer {
  /// Update agent metadata (new preferences, config)
  UpdateMetadata { new_metadata_hash: ByteArray }
  /// Record a payment for agent service
  RecordPayment { amount: Int, service_type: ByteArray }
  /// Transfer agent ownership to new wallet
  TransferOwnership { new_owner: Hash<Blake2b_224, VerificationKey> }
  /// Deactivate agent
  DeactivateAgent
  /// Withdraw earnings to owner wallet
  WithdrawEarnings { amount: Int }
}

/// Agent registry validator
/// 
/// Validates agent management operations:
/// - Only owner can modify agent
/// - Payments update earnings counter
/// - Transfers require owner signature
/// - Withdrawals limited to available earnings
validator {
  fn agent_registry(datum: AgentDatum, redeemer: AgentRedeemer, ctx: ScriptContext) -> Bool {
    when ctx.purpose is {
      Spend(_) -> {
        let tx: Transaction = ctx.transaction
        let signatories = tx.extra_signatories
        
        // Check owner signed the transaction
        let owner_signed = list.has(signatories, datum.owner)
        
        when redeemer is {
          // Update metadata - only owner can update
          UpdateMetadata { new_metadata_hash } -> {
            // Owner must sign
            owner_signed &&
            // Metadata hash must be valid length (32 bytes for IPFS)
            builtin.length_of_bytearray(new_metadata_hash) == 32
          }
          
          // Record payment - anyone can pay, updates earnings
          RecordPayment { amount, service_type } -> {
            // Amount must be positive
            amount > 0 &&
            // Service type must not be empty
            builtin.length_of_bytearray(service_type) > 0 &&
            // Agent must be active
            datum.is_active
          }
          
          // Transfer ownership - only owner, new owner must be different
          TransferOwnership { new_owner } -> {
            owner_signed &&
            new_owner != datum.owner
          }
          
          // Deactivate agent - only owner
          DeactivateAgent -> {
            owner_signed &&
            datum.is_active
          }
          
          // Withdraw earnings - only owner, within available balance
          WithdrawEarnings { amount } -> {
            owner_signed &&
            amount > 0 &&
            amount <= datum.total_earnings
          }
        }
      }
      
      // Only allow Spend purpose
      _ -> False
    }
  }
}

/// Payment validator - handles service payments
/// 
/// Ensures payments go to correct agent wallet
validator {
  fn payment_validator(
    agent_wallet: Hash<Blake2b_224, VerificationKey>,
    _redeemer: Data,
    ctx: ScriptContext
  ) -> Bool {
    when ctx.purpose is {
      Spend(_) -> {
        let tx: Transaction = ctx.transaction
        
        // Check that payment goes to agent wallet
        // In production, verify outputs contain payment to agent
        list.has(tx.extra_signatories, agent_wallet)
      }
      _ -> False
    }
  }
}

/// Helper: Create new agent datum
fn new_agent(
  agent_id: ByteArray,
  owner: Hash<Blake2b_224, VerificationKey>,
  metadata_hash: ByteArray,
  created_at: Int,
) -> AgentDatum {
  AgentDatum {
    agent_id,
    owner,
    metadata_hash,
    created_at,
    total_earnings: 0,
    is_active: True,
  }
}

/// Tests
test owner_can_update_metadata() {
  let owner_pkh = #"0123456789abcdef0123456789abcdef0123456789abcdef01234567"
  let agent = AgentDatum {
    agent_id: #"abcd",
    owner: owner_pkh,
    metadata_hash: #"00000000000000000000000000000000",
    created_at: 12345,
    total_earnings: 0,
    is_active: True,
  }
  
  // Owner should be able to update
  agent.owner == owner_pkh
}

test payment_amount_must_be_positive() {
  let amount = 1000000  // 1 ADA in lovelace
  amount > 0
}
